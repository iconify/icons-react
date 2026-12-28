import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/idh2r8bch.css';
import '../../css/g/gr__pvbvk.css';
import '../../css/r/rj2gs_b9l.css';
import '../../css/q/qne7utbil.css';
import '../../css/b/b11qmxbix.css';
import '../../css/t/tx_bsrbhp.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="idh2r8bch"/><path class="gr__pvbvk"/><path class="rj2gs_b9l"/><path class="qne7utbil"/><circle class="b11qmxbix"/><path class="tx_bsrbhp"/>`,
		"fallback": "flag:bi-4x3",
	});
}

export default Component;
