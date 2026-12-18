import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a6lf_zbcs.css';
import '../../css/b/b34ff4nfr.css';
import '../../css/w/we-f0bgay.css';
import '../../css/u/uiymz6baf.css';
import '../../css/y/yq6gml52e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="a6lf_zbcs"/><rect class="b34ff4nfr"/><circle class="we-f0bgay"/><circle class="uiymz6baf"/><path class="yq6gml52e"/></g>`,
		"fallback": "nodo:ninja",
	});
}

export default Component;
