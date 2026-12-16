import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.pvvseqk-m {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m26.83 33.702l-4.113-7.467h-1.583l-3.507 5.581c-.699 1.112-.016 1.961.792 1.961h2.677");
}

.z0ymrsbae {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m3.296 18.202l1.207 1.207c1.767 1.767 3.92 1.6 5.657 0l10.563-9.73c3.25-2.994 5.689-3.95 9.836-1.473c5.724 3.42 14.145 14.673 14.145 14.673m-3.545 3.545v10.08a4.69 4.69 0 0 1-4.702 4.702h-22.65a4.69 4.69 0 0 1-4.703-4.702v-7.44m23.381-2.904v7.24");
}
</style><path class="z0ymrsbae"/><path class="pvvseqk-m"/>`,
		"fallback": "arcticons:china-mobile-smart-home",
	});
}

export default Component;
