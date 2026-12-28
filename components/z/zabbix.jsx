import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gpj0-jbei.css';
import '../../css/p/p6lp08b6k.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gpj0-jbei"/><path class="p6lp08b6k"/>`,
		"fallback": "devicon:zabbix",
	});
}

export default Component;
