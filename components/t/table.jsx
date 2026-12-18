import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/htm9gf6af.css';
import '../../css/i/is6_vcctw.css';
import '../../css/n/n9h5_9byn.css';
import '../../css/l/lxqdbpbzn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="htm9gf6af"/><path class="is6_vcctw"/><path class="n9h5_9byn"/><path class="lxqdbpbzn"/></g>`,
		"fallback": "kubai-line:table",
	});
}

export default Component;
