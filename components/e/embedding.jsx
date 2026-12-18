import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h835spbdu.css';
import '../../css/c/cbfh2i3qy.css';
import '../../css/c/cn7ba3r4a.css';
import '../../css/g/gr0ydpb0u.css';
import '../../css/m/m8qxq4b2w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h835spbdu"/><line x1="4" x2="15" y1="20" y2="9"/><path class="cbfh2i3qy"/><circle class="cn7ba3r4a"/><circle class="gr0ydpb0u"/><circle class="m8qxq4b2w"/></g>`,
		"fallback": "nodo:embedding",
	});
}

export default Component;
