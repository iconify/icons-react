import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/abu03gmmt.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="abu03gmmt"/>`,
		"fallback": "devicon-plain:zabbix",
	});
}

export default Component;
