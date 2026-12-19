import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o6uy7_zzx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o6uy7_zzx"/>`,
		"fallback": "qingicon:code-block",
	});
}

export default Component;
