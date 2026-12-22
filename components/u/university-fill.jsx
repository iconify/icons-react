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
		"content": `<style>.ureqn6b8k {
  fill: currentColor;
  d: path("M12.702 9.805a2 2 0 0 1-1.404 0L3.649 6.936a1 1 0 0 1 0-1.872l7.649-2.869a2 2 0 0 1 1.404 0l7.649 2.869A1 1 0 0 1 21 6v3a1 1 0 0 1-2 0V7.443ZM7 12v5a1 1 0 0 1-2 0v-5a1 1 0 0 1 2 0m4 0v5a1 1 0 0 1-2 0v-5a1 1 0 0 1 2 0m4 0v5a1 1 0 0 1-2 0v-5a1 1 0 0 1 2 0m4 0v5a1 1 0 0 1-2 0v-5a1 1 0 0 1 2 0m2 8a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Z");
}
</style><path class="ureqn6b8k"/>`,
		"fallback": "coolicons:university-fill",
	});
}

export default Component;
