import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/z/znh48z-yr.css';
import '../../css/a/aw27jwzxs.css';
import '../../css/m/m1gakdb1g.css';
import '../../css/x/xcvi4518t.css';
import '../../css/q/qlwwt2jql.css';
import '../../css/s/sjhfgji6i.css';
import '../../css/o/o38gpkb_m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="znh48z-yr"/><path class="aw27jwzxs"/><path class="m1gakdb1g"/><path class="xcvi4518t"/><path class="qlwwt2jql"/><path class="sjhfgji6i"/><path class="o38gpkb_m"/></g>`,
		"fallback": "fmicon:ruler-pen-twotone",
	});
}

export default Component;
