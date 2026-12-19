import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zmbpf8jeo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zmbpf8jeo"/>`,
		"fallback": "qingicon:circle-image-dashed",
	});
}

export default Component;
