import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/olnc5haxn.css';
import '../../css/k/kyjo5ofqw.css';
import '../../css/b/bvnh70icz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="olnc5haxn"/><path class="kyjo5ofqw"/><path class="bvnh70icz"/></g>`,
		"fallback": "kubai-line:book-stack",
	});
}

export default Component;
