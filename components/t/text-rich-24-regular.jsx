import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.cg4wfvbmv {
  fill: currentColor;
  d: path("M9.87 3.01a.75.75 0 0 1 .624.644l2 15.5a.75.75 0 0 1-1.488.192L10.51 15.5H5a1 1 0 0 1-.1-.008l-1.975 4.085a.75.75 0 0 1-1.35-.654l7.5-15.5l.062-.106a.75.75 0 0 1 .733-.307m6.407 7.273c1.675-.52 3.33-.307 4.454.526c1.173.868 1.655 2.332 1.036 3.944l-1.817 4.764a.75.75 0 0 1-1.393.013c-.6.302-1.27.47-1.972.47a3.085 3.085 0 0 1-3.085-3.085v-.21a3.296 3.296 0 0 1 3.174-3.295l3.86-.143c-.03-.537-.294-.957-.694-1.253c-.66-.488-1.793-.71-3.117-.298a.75.75 0 1 1-.446-1.433m.452 4.625c-.965.036-1.73.83-1.73 1.796v.211c.001.876.71 1.585 1.586 1.585a2.88 2.88 0 0 0 2.72-1.93l.624-1.78zM5.623 14h4.693l-.988-7.657z");
}
</style><path class="cg4wfvbmv"/>`,
		"fallback": "fluent:text-rich-24-regular",
	});
}

export default Component;
