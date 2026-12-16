import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dboat_bgm.css';
import '../../css/w/wqlkw9jlh.css';
import '../../css/b/bn54rom8g.css';
import '../../css/z/ze545tbxj.css';
import '../../css/g/guugqt5lw.css';
import '../../css/h/hor6ariqp.css';
import '../../css/k/kaa32_bqh.css';
import '../../css/n/nleb38bif.css';
import '../../css/z/z43sugerf.css';
import '../../css/p/p929ibhna.css';
import '../../css/y/y5g5qx0bb.css';
import '../../css/o/o1a1ylr2l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dboat_bgm wm-shadow"/><path class="wm-k wqlkw9jlh"/><path class="bn54rom8g wm-k"/><path class="wm-k ze545tbxj"/><path class="guugqt5lw wm-k"/><path class="hor6ariqp wm-k"/><path class="kaa32_bqh wm-k"/><path class="nleb38bif wm-k"/><path class="wm-shine z43sugerf"/><path class="p929ibhna wm-k"/><path class="wm-k y5g5qx0bb"/><path class="o1a1ylr2l wm-s"/>`,
		"fallback": "withicons-pastel:reindeer",
	});
}

export default Component;
