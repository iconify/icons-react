import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/h/haty87bmy.css';
import '../../css/c/caj08rbhy.css';
import '../../css/z/zdyxhqbxu.css';
import '../../css/k/kv2acr0sd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="haty87bmy"/><path class="caj08rbhy"/><path class="zdyxhqbxu"/><path class="kv2acr0sd"/></g>`,
		"fallback": "kineticons:panel-top-dashed-duotone",
	});
}

export default Component;
