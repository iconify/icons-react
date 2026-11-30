import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t629rv5wv.css';
import '../../css/x/xkqxx1dfm.css';
import '../../css/h/h6spgyzbh.css';
import '../../css/j/jkyyojjtm.css';
import '../../css/a/anz3d5a6a.css';
import '../../css/j/jze123mlz.css';
import '../../css/a/an_vsc8gh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="t629rv5wv"/><path class="xkqxx1dfm"/><path class="h6spgyzbh"/><path class="jkyyojjtm"/><path class="t629rv5wv"/><path class="anz3d5a6a"/><path class="jze123mlz"/><path class="xkqxx1dfm"/><path class="an_vsc8gh"/></g>`,
		"fallback": "kineticons:boxes-linked-duotone",
	});
}

export default Component;
