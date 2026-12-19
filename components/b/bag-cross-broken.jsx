import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/a/anai0xkzu.css';
import '../../css/f/fg52x3bnb.css';
import '../../css/i/i_kzouhkj.css';
import '../../css/k/ka52dobpf.css';
import '../../css/g/g6vr5tzqg.css';
import '../../css/f/fx75gbc3w.css';
import '../../css/s/shma2l8nl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="anai0xkzu"/><path class="fg52x3bnb"/><path class="i_kzouhkj"/><path class="ka52dobpf"/><path class="g6vr5tzqg"/><path class="fx75gbc3w"/><path class="shma2l8nl"/></g>`,
		"fallback": "fmicon:bag-cross-broken",
	});
}

export default Component;
