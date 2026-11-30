import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/b/bnl0__-_x.css';
import '../../css/h/h9knwilih.css';
import '../../css/u/uqj-3qvys.css';
import '../../css/v/v9unidcnn.css';
import '../../css/v/v1f0qjzqm.css';
import '../../css/l/lhgwj1blb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="bnl0__-_x"/><path class="h9knwilih"/><path class="uqj-3qvys"/><path class="v9unidcnn"/><path class="v1f0qjzqm"/><path class="lhgwj1blb"/></g>`,
		"fallback": "kineticons:user-group-duotone",
	});
}

export default Component;
