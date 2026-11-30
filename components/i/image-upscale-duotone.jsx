import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/b/btolhcbkj.css';
import '../../css/k/kht8i25ds.css';
import '../../css/u/uh2nwbvqh.css';
import '../../css/b/b1y7ktbrk.css';
import '../../css/z/z6qshg1zl.css';
import '../../css/h/hebw6la6f.css';
import '../../css/s/s3gistd8r.css';
import '../../css/h/h6s9xxb3h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="btolhcbkj"/><path class="kht8i25ds"/><path class="uh2nwbvqh"/><path class="b1y7ktbrk"/><path class="z6qshg1zl"/><path class="hebw6la6f"/><path class="s3gistd8r"/><path class="h6s9xxb3h"/></g>`,
		"fallback": "kineticons:image-upscale-duotone",
	});
}

export default Component;
