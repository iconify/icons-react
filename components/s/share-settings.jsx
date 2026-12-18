import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ywfc_z2mj.css';
import '../../css/n/nrza8efxi.css';
import '../../css/v/vz9jefb5d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ywfc_z2mj"/><circle class="nrza8efxi"/><line x1="8.2" x2="15.8" y1="10.8" y2="6.7"/><path class="vz9jefb5d"/></g>`,
		"fallback": "nodo:share-settings",
	});
}

export default Component;
