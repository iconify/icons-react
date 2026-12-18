import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/umkowes1b.css';
import '../../css/j/jl5136wsi.css';
import '../../css/m/mvj9hxb9h.css';
import '../../css/b/bbsmjpbni.css';
import '../../css/t/t__befb3a.css';
import '../../css/p/pesjcyt4x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="umkowes1b"/><path class="jl5136wsi"/><circle class="mvj9hxb9h"/><rect class="bbsmjpbni"/><rect class="t__befb3a"/><rect class="pesjcyt4x"/></g>`,
		"fallback": "nodo:tuk-tuk",
	});
}

export default Component;
