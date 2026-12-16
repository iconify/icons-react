import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/l/ljq-eqbew.css';
import '../../css/m/m4c327bnl.css';
import '../../css/c/czbfsob0t.css';
import '../../css/q/qc2vc9rsq.css';
import '../../css/t/t13qiac6b.css';
import '../../css/e/e78k15v9f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ljq-eqbew"/><path class="m4c327bnl"/><path class="czbfsob0t wm-shine"/><path class="qc2vc9rsq wm-k"/><path class="t13qiac6b wm-a"/><path class="e78k15v9f wm-deco"/></g>`,
		"fallback": "withicons-kawaii:file-badge",
	});
}

export default Component;
