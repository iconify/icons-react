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
		"content": `<style>.tw7hfiy6b {
  fill: currentColor;
  d: path("M2 6c0-1.064.418-2.078 1.172-2.828A3.98 3.98 0 0 1 6 2a1 1 0 0 1 0 2c-.533 0-1.039.207-1.414.586A1.98 1.98 0 0 0 4 6a1 1 0 0 1-2 0m8-4h4a1 1 0 0 1 0 2h-4a1 1 0 0 1 0-2m8 0c1.064 0 2.078.418 2.828 1.172A3.98 3.98 0 0 1 22 6a1 1 0 0 1-2 0c0-.533-.207-1.039-.586-1.414A1.98 1.98 0 0 0 18 4a1 1 0 0 1 0-2M8.315 8.443a4.001 4.001 0 0 1 7.37 3.114a4.001 4.001 0 0 1-7.37-3.114M2 14v-4a1 1 0 0 1 2 0v4a1 1 0 0 1-2 0m20-4v4a1 1 0 0 1-2 0v-4a1 1 0 0 1 2 0M6 22a3.98 3.98 0 0 1-2.828-1.172A3.98 3.98 0 0 1 2 18a1 1 0 0 1 2 0c0 .877.575 1.654 1.413 1.913a7.499 7.499 0 0 1 13.174 0A2.005 2.005 0 0 0 20 18a1 1 0 0 1 2 0a3.98 3.98 0 0 1-1.172 2.828A3.98 3.98 0 0 1 18 22Z");
}
</style><path class="tw7hfiy6b"/>`,
		"fallback": "coolicons:square-dashed-user-fill-round",
	});
}

export default Component;
