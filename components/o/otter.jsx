import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rx-t-xbry.css';
import '../../css/n/np0-3ubuf.css';
import '../../css/y/yop9q11eb.css';
import '../../css/p/p2pj-stho.css';
import '../../css/m/mvj9hxb9h.css';
import '../../css/v/v6lonhbkw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rx-t-xbry"/><path class="np0-3ubuf"/><circle class="yop9q11eb"/><circle class="p2pj-stho"/><circle class="mvj9hxb9h"/><path class="v6lonhbkw"/></g>`,
		"fallback": "nodo:otter",
	});
}

export default Component;
