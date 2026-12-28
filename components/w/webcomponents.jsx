import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rfmk4_bha.css';
import '../../css/q/qbbtv9x_n.css';
import '../../css/c/cg8qcx4dj.css';
import '../../css/u/uhuf3mb4d.css';
import '../../css/t/tc8gk2cww.css';
import '../../css/v/vpd40rb2c.css';
import '../../css/x/xuev5dbtq.css';
import '../../css/s/s6ctq7bby.css';
import '../../css/r/rh1j1mbyv.css';
import '../../css/j/jeha4hb4s.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<defs><linearGradient id="SVGvYykzHSh" x1="0%" x2="100%" y1="50%" y2="50%"><stop offset="0%" class="rfmk4_bha"/><stop offset="100%" class="qbbtv9x_n"/></linearGradient><linearGradient id="SVGF9WwgdES" x1="100%" x2="0%" y1="50%" y2="50%"><stop offset="0%" class="cg8qcx4dj"/><stop offset="100%" class="uhuf3mb4d"/></linearGradient></defs><path class="tc8gk2cww"/><path class="vpd40rb2c"/><path class="xuev5dbtq"/><path fill="url(#SVGvYykzHSh)" class="s6ctq7bby"/><path fill="url(#SVGF9WwgdES)" class="rh1j1mbyv"/><path class="jeha4hb4s"/>`,
		"fallback": "devicon:webcomponents",
	});
}

export default Component;
