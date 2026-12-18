import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z-a86b9uj.css';
import '../../css/x/x5jk2tb4u.css';
import '../../css/n/n_j5ekbmw.css';
import '../../css/v/vlr7hbxft.css';
import '../../css/m/m-cuv77kf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="z-a86b9uj"><path class="x5jk2tb4u"/><path class="n_j5ekbmw"/></g><path class="vlr7hbxft"/><path class="m-cuv77kf"/>`,
		"fallback": "pikaicons:grid-dashboard-02-duo-stroke",
	});
}

export default Component;
