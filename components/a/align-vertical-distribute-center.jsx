import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oz3u6kv0q.css';
import '../../css/t/tmve-u0kt.css';
import '../../css/h/hed90zs6t.css';
import '../../css/s/s55jbiw6r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="oz3u6kv0q"/><path class="tmve-u0kt"/><path class="hed90zs6t"/><path class="s55jbiw6r"/></g>`,
		"fallback": "kubai-line:align-vertical-distribute-center",
	});
}

export default Component;
