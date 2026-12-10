import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":12,"height":12};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.hfdqyob1f {
  fill: currentColor;
  d: path("M5.995 11c-.05 0-.1 0-.15-.02c-.18-.06-4.345-1.45-4.345-4.983V2.986c0-.27.21-.48.47-.5c.02 0 1.662-.11 3.765-1.411c.16-.1.37-.1.53 0c2.103 1.31 3.755 1.41 3.765 1.41c.26.02.47.23.47.501v3.011c0 3.522-4.175 4.923-4.355 4.983c-.05.02-.1.02-.15.02M2.491 3.426v2.571c0 2.462 2.803 3.702 3.504 3.972c.7-.27 3.504-1.51 3.504-3.971V3.425c-.66-.11-1.962-.43-3.504-1.34c-1.542.91-2.843 1.23-3.504 1.34");
}
</style><path class="hfdqyob1f"/>`,
		"fallback": "fluent:shield-12-regular",
	});
}

export default Component;
