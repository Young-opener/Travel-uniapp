let baseUrl = ''

// 环境配置：根据开发/生产环境自动切换 API 地址
if (process.env.NODE_ENV === 'development') {
	//baseUrl = 'http://localhost:5173/api'
	baseUrl = 'https://apifoxmock.com/m1/4728220-0-default/api'
} else {
	baseUrl = 'https://apifoxmock.com/m1/4728220-0-default/api'
}

/**
 * 统一 HTTP 请求封装
 * 功能：
 * 1. 统一请求入口，便于维护
 * 2. 自动携带 token，无需每次手动添加
 * 3. 统一错误处理，提升代码质量
 * 4. 支持 Promise，可使用 async/await
 */
export default function http(url, data = {}, method = 'GET') {

	// 对外支持链式调用
	return new Promise((resolve, reject) => {
		uni.request({
			url: baseUrl + url,
			data,
			method,
			header: {
				//自动携带 token：从本地存储读取 token，无需手动添加
				'token': uni.getStorageSync('token') || ''
			},
			success: res => {
				//统一响应处理：根据业务状态码进行统一处理
				if (res.statusCode == 200) {
					if (res.data.code == 1) {
						//成功：返回数据
						resolve(res.data.data)
					} else if (res.data.code == 0) {
						//失败：统一提示错误信息
						uni.showToast({
							title: res.data.msg,
							icon: 'none'
						})
						reject(res.data.msg)
					}
				}
			},
			fail: () => {
				//统一错误处理：网络请求失败时统一提示
				uni.showToast({
					title: '服务器请求异常',
					icon: 'none'
				})
			}
		})
	})
}