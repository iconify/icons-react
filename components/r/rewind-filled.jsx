import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bkolsxyyq.css';
import '../../css/p/pz16xacpd.css';
import '../../css/n/nseiozbgb.css';
import '../../css/y/y9arhtm8a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="bkolsxyyq"/><path class="pz16xacpd"/><path class="nseiozbgb"/><path class="y9arhtm8a"/></g>`,
		"fallback": "kineticons:rewind-filled",
	});
}

export default Component;
