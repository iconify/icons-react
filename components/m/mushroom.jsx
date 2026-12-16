import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/i/ib3a7zmsd.css';
import '../../css/t/ta22rcj5f.css';
import '../../css/i/iqle4-bvd.css';
import '../../css/h/h5wznj1xo.css';
import '../../css/h/hacvtbbqw.css';
import '../../css/a/arz200b5k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="ib3a7zmsd wm-shadow"/><path class="ta22rcj5f wm-shadow"/><path class="iqle4-bvd"/><path class="h5wznj1xo"/><path class="hacvtbbqw"/><path class="arz200b5k"/></g>`,
		"fallback": "withicons-brutal:mushroom",
	});
}

export default Component;
