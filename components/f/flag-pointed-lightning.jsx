import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zbqxlv9ld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zbqxlv9ld"/>`,
		"fallback": "qingicon:flag-pointed-lightning",
	});
}

export default Component;
