import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.bubb04bvi {
  fill: currentColor;
  d: path("M14.5 10a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9M7.086 3a1.5 1.5 0 0 1 1.06.44L9.708 5H13.5A2.5 2.5 0 0 1 16 7.5v.505h.496c1.715 0 2.855 1.654 2.403 3.193a5.5 5.5 0 0 0-.93-.965a1.496 1.496 0 0 0-1.473-1.228h-1.794Q14.602 9 14.5 9q-.101 0-.202.005h-7.2a2 2 0 0 0-1.73 1L3.204 13.75a1.502 1.502 0 0 0 1.08 2.234q.106.015.22.016h4.703q.149.524.393 1H4.5a2.46 2.46 0 0 1-1.623-.599A2.5 2.5 0 0 1 2 14.461V5.5A2.5 2.5 0 0 1 4.5 3zm7.768 9.147a.5.5 0 0 0-.707.707L15.293 14H12.5a.5.5 0 1 0 0 1h2.793l-1.146 1.146a.5.5 0 1 0 .707.707l2-2a.5.5 0 0 0 0-.707zM4.5 4A1.5 1.5 0 0 0 3 5.5v6.605l1.501-2.6a3 3 0 0 1 2.598-1.5H15V7.5A1.5 1.5 0 0 0 13.5 6h-4a.5.5 0 0 1-.353-.146L7.44 4.146A.5.5 0 0 0 7.086 4z");
}
</style><path class="bubb04bvi"/>`,
		"fallback": "fluent:folder-open-arrow-right-20-regular",
	});
}

export default Component;
