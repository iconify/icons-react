import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/aad2v0nxw.css';
import '../../css/a/awrphub5i.css';
import '../../css/y/yu1df4bku.css';
import '../../css/m/mlp4fjbyw.css';
import '../../css/j/j-htu1e7b.css';
import '../../css/o/o1zcxry3e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="aad2v0nxw"/><path class="awrphub5i"/><path class="yu1df4bku"/><path class="mlp4fjbyw"/><path class="j-htu1e7b"/><path class="o1zcxry3e"/></g>`,
		"fallback": "kineticons:map-pin-pen-filled",
	});
}

export default Component;
