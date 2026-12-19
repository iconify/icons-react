import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zzvevy05b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zzvevy05b"/>`,
		"fallback": "qingicon:diamond-dashed-dot",
	});
}

export default Component;
