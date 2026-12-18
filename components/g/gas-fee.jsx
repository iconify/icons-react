import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/k/kgny0gv9p.css';
import '../../css/e/eveygebuw.css';
import '../../css/w/wu-2fgbxv.css';
import '../../css/a/a13knob1r.css';
import '../../css/q/qarj4fbcl.css';
import '../../css/p/pmdlombwp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="kgny0gv9p"/><path class="eveygebuw"/><path class="wu-2fgbxv"/><path class="a13knob1r"/><path class="qarj4fbcl"/><path class="pmdlombwp"/></g>`,
		"fallback": "biskit:gas-fee",
	});
}

export default Component;
