import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/y/yl8euumlo.css';
import '../../css/x/xn6e38btf.css';
import '../../css/p/pzho6vrsz.css';
import '../../css/a/au134hbhe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><line x1="6.5" x2="9" y1="7.5" y2="7.5"/><circle class="yl8euumlo"/><line x1="15.5" x2="17.5" y1="7.5" y2="7.5"/><circle class="xn6e38btf"/><line x1="10" x2="13.5" y1="12" y2="12"/><circle class="pzho6vrsz"/><line x1="6.5" x2="8.5" y1="16.5" y2="16.5"/><circle class="au134hbhe"/><line x1="14.75" x2="17.5" y1="16.5" y2="16.5"/></g>`,
		"fallback": "nodo:noise-texture",
	});
}

export default Component;
