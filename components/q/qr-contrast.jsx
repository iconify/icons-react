import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b8sz8g10j.css';
import '../../css/o/otegb2bsc.css';
import '../../css/a/apzulq8aw.css';
import '../../css/l/lrlr9cbvg.css';
import '../../css/f/fb23ytb8m.css';
import '../../css/b/b2xj1jbfu.css';
import '../../css/f/fieo7b_rf.css';
import '../../css/y/ydktljcwa.css';
import '../../css/p/pvr9b9b1s.css';
import '../../css/o/o89phjb9b.css';
import '../../css/f/fbveze74s.css';
import '../../css/m/mqzb3wejf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="b8sz8g10j"/><path class="otegb2bsc"/><path class="apzulq8aw"/><path class="lrlr9cbvg"/><path class="fb23ytb8m"/><path class="b2xj1jbfu"/><path class="fieo7b_rf"/><path class="ydktljcwa"/><path class="pvr9b9b1s"/><path class="o89phjb9b"/><path class="fbveze74s"/><path class="mqzb3wejf"/>`,
		"fallback": "pikaicons:qr-contrast",
	});
}

export default Component;
