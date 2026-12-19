import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/i/i_kzouhkj.css';
import '../../css/k/ka52dobpf.css';
import '../../css/g/g6vr5tzqg.css';
import '../../css/k/k6yf0snhe.css';
import '../../css/u/uvwl6t84n.css';
import '../../css/f/fx75gbc3w.css';
import '../../css/z/z4t-24seu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="i_kzouhkj"/><path class="ka52dobpf"/><path class="g6vr5tzqg"/><path class="k6yf0snhe"/><path class="uvwl6t84n"/><path class="fx75gbc3w"/><path class="z4t-24seu"/></g>`,
		"fallback": "fmicon:bag-broken",
	});
}

export default Component;
