import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ufv2bsbuv {
  fill: currentColor;
  d: path("M10.5 6a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9M7.715 1.09c.17-.12.4-.12.57 0c2.366 1.655 5.24 2.058 5.284 2.06c.25.03.431.25.431.5v2.607a5.5 5.5 0 0 0-.991-.652V4.07c-.901-.17-3.043-.69-5.004-1.97C6.043 3.38 3.902 3.9 3 4.07V8c0 2.053 1.152 3.51 2.366 4.477c.303.785.78 1.484 1.386 2.047C5.053 13.71 2 11.731 2 8V3.65c0-.25.19-.46.43-.5c.045-.002 2.929-.414 5.285-2.06m3.139 7.056a.5.5 0 1 0-.707.708L11.293 10H8.5a.5.5 0 0 0 0 1h2.793l-1.146 1.146a.5.5 0 1 0 .707.707l2-2a.5.5 0 0 0 0-.707z");
}
</style><path class="ufv2bsbuv"/>`,
		"fallback": "fluent:shield-arrow-right-16-regular",
	});
}

export default Component;
