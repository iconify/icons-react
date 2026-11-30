import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rndctpb-y.css';
import '../../css/q/qtknvacdd.css';
import '../../css/s/ssbkgyqzc.css';
import '../../css/n/npjge_bnl.css';
import '../../css/s/sn6-t3h8w.css';
import '../../css/v/vozbw_93s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rndctpb-y"/><path class="rndctpb-y"/><path class="qtknvacdd"/><path class="ssbkgyqzc"/><path class="npjge_bnl"/><path class="sn6-t3h8w"/><path class="vozbw_93s"/></g>`,
		"fallback": "kineticons:fish-duotone",
	});
}

export default Component;
