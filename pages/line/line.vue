<template>
	<view class="line">
		<view class="mapBox">
			<!-- 地图展示：显示景点位置，支持标记点 -->
			<map v-if="detailInfo.id" style="width: 100%;height: 900rpx;" :markers="detailInfo.markers" :latitude="detailInfo.location[0]" :longitude="detailInfo.location[1]" :show-scale="true"></map>
		</view>
		<view class="infos">
			<view class="tit">
				当前游玩项目：{{ detailInfo.title }}
			</view>
			<view class="stars">
				<text>项目推荐：</text>
				<!-- 评分组件：星级评分展示 -->
				<up-rate :count="count" v-model="detailInfo.count"></up-rate>
			</view>
			<view class="scrollView">
				<!-- 横向滚动列表：展示相关游玩项目 -->
				<up-scroll-list
				:indicator="true"
				indicatorColor="#fff0f0"
				indicatorActiveColor="#f56c6c"
				>
					<view class="items" v-for="item in detailInfo.other" :key="item.id">
						<image class="img" :src="item.url" mode="aspectFill"></image>
						<view class="title">{{ item.name }}</view>
					</view>
				</up-scroll-list>
			</view>
		</view>
	</view>
</template>

<script setup>
	import { onLoad } from '@dcloudio/uni-app'
	import { projectInfo } from '../../api/api.js'
	import {
		ref,
		reactive
	} from 'vue'
	
	const detailInfo = ref({})
	
	const count = ref(5)
	
	// 页面加载时根据 ID 获取项目详情
	onLoad((props) => {
		projectInfo({ id: props.id }).then((data) => {
			console.log(data)
			detailInfo.value = data
		})
	})
</script>

<style lang="scss">
.infos {
	padding: 20rpx;
	box-sizing: border-box;
	.tit {
		font-size: 34rpx;
		font-weight: 600;
		color: #333;
	}
	.stars {
		font-size: 28rpx;
		margin: 20rpx 0 40rpx;
		display: flex;
	}
	.items {
		margin-right: 20rpx;
		text-align: center;
	}
	.img {
		width: 320rpx;
		height: 200rpx;
		border-radius: 14rpx;
	}
	.title {
		font-size: 28rpx;
		font-weight: 600;
		color: #333;
	}
}
</style>
