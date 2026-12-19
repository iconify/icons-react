import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/p/pzmgp_bql.css';
import '../../css/h/h81grfqvz.css';
import '../../css/n/njhe0qbhb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><g class="n52mgrb1s"><path class="pzmgp_bql"/><path class="h81grfqvz"/></g><path class="njhe0qbhb"/></g>`,
		"fallback": "fmicon:like-tag-twotone",
	});
}

export default Component;
