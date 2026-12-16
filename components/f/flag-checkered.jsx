import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cq4h1bh_z.css';
import '../../css/n/n82-tz0uv.css';
import '../../css/i/ifrj-tf1r.css';
import '../../css/m/m9gezur_u.css';
import '../../css/x/xq4ofz_ay.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cq4h1bh_z wm-k"/><path class="n82-tz0uv wm-k"/><path class="ifrj-tf1r wm-k"/><path class="m9gezur_u wm-a"/><path class="wm-a xq4ofz_ay"/>`,
		"fallback": "withicons-bauhaus:flag-checkered",
	});
}

export default Component;
