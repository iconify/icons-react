import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pkgdwacbb.css';
import '../../css/l/l6m47rb1a.css';
import '../../css/a/angkrgbjb.css';
import '../../css/s/sy3_l6blq.css';
import '../../css/j/j-mlb3y4j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="pkgdwacbb"/><path class="l6m47rb1a"/><path class="angkrgbjb"/><path class="sy3_l6blq"/><path class="j-mlb3y4j"/></g>`,
		"fallback": "fmicon:hedera-hashgraph-hbar-bulk",
	});
}

export default Component;
