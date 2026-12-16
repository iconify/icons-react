import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/o/okqm3caos.css';
import '../../css/b/bjs4clbia.css';
import '../../css/e/e_i2s8b7k.css';
import '../../css/f/fkvcb4ekb.css';
import '../../css/w/wnveq1bjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="okqm3caos"/><path class="bjs4clbia wm-shine"/><path class="e_i2s8b7k wm-k"/><path class="fkvcb4ekb wm-a"/><path class="wm-deco wnveq1bjc"/></g>`,
		"fallback": "withicons-kawaii:folder-input",
	});
}

export default Component;
