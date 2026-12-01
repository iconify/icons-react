import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.crbxhdbxc {
  fill: var(--svg-color--8fd9b5, #8fd9b5);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.e35babcyf {
  fill: var(--svg-color--8fd9b5, #8fd9b5);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.kx05c2gaa {
  fill: var(--svg-color--4081ec, #4081ec);
  d: path("M8.96 24.14c0-.31 0-.31 2.2-3.28l6.94 9.04h-4.97c-4.17-5.41-4.17-5.42-4.17-5.76");
}

.u14id7b0q {
  fill: var(--svg-color--f7bb07, #f7bb07);
  d: path("M24.93 23.97h2.66v3.44l-1.92 2.49H20.7z");
}

.wyq4nbckc {
  fill: var(--svg-color--d44235, #d44235);
  d: path("m11.16 20.86l1.86-2.54h5.08l-4.4 5.93h-2.54z");
}

.x7-3o7qvh {
  fill: var(--svg-color--0f9855, #0f9855);
  d: path("M20.7 18.32h4.9c4.12 5.37 4.3 5.57 4.3 5.82c0 .24-.03.36-2.31 3.27z");
}
</style><path class="crbxhdbxc"/><path class="e35babcyf"/><path class="wyq4nbckc"/><path class="u14id7b0q"/><path class="kx05c2gaa"/><path class="x7-3o7qvh"/>`,
		"fallback": "vscode-icons:folder-type-protobuf-opened",
	});
}

export default Component;
