import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bvpiawbws.css';
import '../../css/s/scyboq55f.css';
import '../../css/y/y18rdwb6w.css';
import '../../css/x/xzcas6bio.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bvpiawbws"/><circle class="scyboq55f"/><circle class="y18rdwb6w"/><circle class="xzcas6bio"/></g>`,
		"fallback": "nodo:cloud-moon-snow",
	});
}

export default Component;
