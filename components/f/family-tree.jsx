import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xzywekv8o.css';
import '../../css/b/b20yu3bdd.css';
import '../../css/v/va-g7nbbv.css';
import '../../css/d/d39cx59hv.css';
import '../../css/u/urcq6ybwe.css';
import '../../css/b/bbk3tl_kn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="xzywekv8o"/><path class="b20yu3bdd"/><circle class="va-g7nbbv"/><path class="d39cx59hv"/><circle class="urcq6ybwe"/><path class="bbk3tl_kn"/></g>`,
		"fallback": "nodo:family-tree",
	});
}

export default Component;
