import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p3qs_nbnv.css';
import '../../css/a/awi98hbwa.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p3qs_nbnv"/><path class="awi98hbwa"/>`,
		"fallback": "devicon:zabbix-wordmark",
	});
}

export default Component;
