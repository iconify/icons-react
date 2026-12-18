import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/n/nphbxwy1w.css';
import '../../css/i/i_8xberng.css';
import '../../css/d/dkcg_4bdw.css';
import '../../css/r/r0jr02bnv.css';
import '../../css/g/g0ng_wbca.css';
import '../../css/f/fq17uijpk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="nphbxwy1w"/><path class="i_8xberng"/><path class="dkcg_4bdw"/><circle class="r0jr02bnv"/><circle class="g0ng_wbca"/><circle class="fq17uijpk"/></g>`,
		"fallback": "biskit:chandelier",
	});
}

export default Component;
