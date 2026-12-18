import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/inbjtrb-l.css';
import '../../css/u/uwx1igfxn.css';
import '../../css/s/s3mbff3jb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="inbjtrb-l"/><path class="uwx1igfxn"/><path class="s3mbff3jb"/></g>`,
		"fallback": "biskit:bell-off",
	});
}

export default Component;
