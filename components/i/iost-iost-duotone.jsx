import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/b/b6f3pkkga.css';
import '../../css/t/tg3r4msdq.css';
import '../../css/s/scuikkbdw.css';
import '../../css/f/fr6trtb-i.css';
import '../../css/h/hyhf5gb7z.css';
import '../../css/b/bqy6fdcdx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="b6f3pkkga"/><path class="tg3r4msdq"/></g><path class="scuikkbdw"/><path class="fr6trtb-i"/><path class="hyhf5gb7z"/><path class="bqy6fdcdx"/></g>`,
		"fallback": "fmicon:iost-iost-duotone",
	});
}

export default Component;
