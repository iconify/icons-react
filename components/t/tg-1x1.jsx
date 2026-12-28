import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e1nhvobmk.css';
import '../../css/g/g13m4rbgy.css';
import '../../css/s/s9kps_bxa.css';
import '../../css/v/v2v1kxyjg.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e1nhvobmk"/><path class="g13m4rbgy"/><path class="s9kps_bxa"/><path class="v2v1kxyjg"/>`,
		"fallback": "flag:tg-1x1",
	});
}

export default Component;
