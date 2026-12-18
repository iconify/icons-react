import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t-7lz5bmz.css';
import '../../css/i/ihvp90l6o.css';
import '../../css/y/yqp90naka.css';
import '../../css/x/x5ue36n6f.css';
import '../../css/x/xnupz1bqs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="t-7lz5bmz"/><circle class="ihvp90l6o"/><path class="yqp90naka"/><circle class="x5ue36n6f"/><path class="xnupz1bqs"/></g>`,
		"fallback": "nodo:keychain",
	});
}

export default Component;
