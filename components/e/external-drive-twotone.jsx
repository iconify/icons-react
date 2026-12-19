import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g4v0y8bnl.css';
import '../../css/q/qm7f-p98a.css';
import '../../css/z/z91fkab1g.css';
import '../../css/f/fi8js6a4s.css';
import '../../css/v/vj-_-jnql.css';
import '../../css/o/o1y8qp5al.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g4v0y8bnl"/><path class="qm7f-p98a"/><path class="z91fkab1g"/><path class="fi8js6a4s"/><path class="vj-_-jnql"/><path class="o1y8qp5al"/></g>`,
		"fallback": "fmicon:external-drive-twotone",
	});
}

export default Component;
