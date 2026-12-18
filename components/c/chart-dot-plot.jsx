import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yoosi5bbj.css';
import '../../css/g/gx5t6abnn.css';
import '../../css/k/kv68icsqk.css';
import '../../css/f/f4wr7qmxt.css';
import '../../css/i/i_kvgv4vk.css';
import '../../css/s/scgymrfie.css';
import '../../css/p/ptomdeb6z.css';
import '../../css/e/e6xm18bsw.css';
import '../../css/a/anegior6k.css';
import '../../css/a/a6mpug0gw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3.5" x2="20.5" y1="20.5" y2="20.5"/><circle class="yoosi5bbj"/><circle class="gx5t6abnn"/><circle class="kv68icsqk"/><circle class="f4wr7qmxt"/><circle class="i_kvgv4vk"/><circle class="scgymrfie"/><circle class="ptomdeb6z"/><circle class="e6xm18bsw"/><circle class="anegior6k"/><circle class="a6mpug0gw"/></g>`,
		"fallback": "nodo:chart-dot-plot",
	});
}

export default Component;
