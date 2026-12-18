import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/niiam7ckg.css';
import '../../css/s/s2r1flzql.css';
import '../../css/g/gq2mheg9a.css';
import '../../css/h/hgpgc_bhx.css';
import '../../css/o/oe-5n0buq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="niiam7ckg"/><circle class="s2r1flzql"/><circle class="gq2mheg9a"/><circle class="hgpgc_bhx"/><path class="oe-5n0buq"/></g>`,
		"fallback": "nodo:giraffe",
	});
}

export default Component;
