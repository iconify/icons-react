import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/ks6jkbbsx.css';
import '../../css/m/m9_v9tfin.css';
import '../../css/i/iiouxzb9t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ks6jkbbsx"/><circle class="m9_v9tfin"/><line x1="9.75" x2="21" y1="12" y2="12"/><line x1="11.75" x2="11.75" y1="10" y2="14"/><path class="iiouxzb9t"/><line x1="15.5" x2="15.5" y1="12" y2="14.5"/></g>`,
		"fallback": "nodo:master-key",
	});
}

export default Component;
