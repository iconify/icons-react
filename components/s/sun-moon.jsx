import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l5eak3k2p.css';
import '../../css/l/lma1ifoaz.css';
import '../../css/a/a81pjobil.css';
import '../../css/e/eslybobxv.css';
import '../../css/a/a38u83bdp.css';
import '../../css/t/t794t5dsq.css';
import '../../css/g/gv67b73bs.css';
import '../../css/i/i2d2fqbto.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="l5eak3k2p"><circle class="lma1ifoaz wm-shadow"/><circle class="a81pjobil wm-shadow"/><path class="eslybobxv wm-a"/><circle class="a38u83bdp wm-shadow"/><circle class="t794t5dsq wm-k"/><path class="gv67b73bs wm-k"/><path class="i2d2fqbto wm-a"/></g>`,
		"fallback": "withicons-brutal:sun-moon",
	});
}

export default Component;
