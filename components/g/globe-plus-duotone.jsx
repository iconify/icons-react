import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j51mtvadb.css';
import '../../css/j/j7fmeogaf.css';
import '../../css/d/dasawacld.css';
import '../../css/n/nqr46mbnw.css';
import '../../css/h/hyohoqb9b.css';
import '../../css/b/bxydvmbwg.css';
import '../../css/p/p8wmj2bct.css';
import '../../css/i/ias1u2bbq.css';
import '../../css/o/oyjqk5bct.css';
import '../../css/w/wmkfppbjl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="j51mtvadb"/><path class="j7fmeogaf"/><path class="dasawacld"/><path class="nqr46mbnw"/><path class="hyohoqb9b"/><path class="bxydvmbwg"/><path class="p8wmj2bct"/><path class="ias1u2bbq"/><path class="oyjqk5bct"/><path class="wmkfppbjl"/></g>`,
		"fallback": "kineticons:globe-plus-duotone",
	});
}

export default Component;
