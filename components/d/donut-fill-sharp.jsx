import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.nqsqym-qi {
  fill: currentColor;
  d: path("M2.786 8.107C4.936 3.02 10.804.639 15.892 2.788s7.469 8.016 5.32 13.104s-8.016 7.469-13.104 5.32S.637 13.195 2.786 8.107m11.237-2.152l-.8-1.024a1 1 0 1 0-1.576 1.231l.8 1.024a1 1 0 0 0 1.576-1.231M5.928 8.178l.226 1.281a1 1 0 1 0 1.969-.348l-.225-1.28a1 1 0 0 0-1.97.347m10.618-.754a1 1 0 0 0-.518 1.932l1.256.337a1 1 0 0 0 .518-1.932ZM12 15a3 3 0 1 0 0-6a3 3 0 0 0 0 6m6.519-1.122l.611-1.147a1 1 0 0 0-1.766-.939l-.61 1.147a1 1 0 0 0 .917 1.469a1 1 0 0 0 .848-.53M5.2 14.321a1 1 0 0 0 1.879.684l.445-1.222a1 1 0 1 0-1.88-.684Zm9.966 4.117a1 1 0 0 0 .551-1.922l-1.249-.359a1 1 0 0 0-.552 1.923Zm-6.262.053l1.295-.114a1 1 0 0 0-.174-1.992l-1.295.113a1 1 0 0 0 .174 1.993");
}
</style><path class="nqsqym-qi"/>`,
		"fallback": "coolicons:donut-fill-sharp",
	});
}

export default Component;
