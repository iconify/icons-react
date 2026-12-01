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
		"content": `<style>.fvrcs7l5c {
  d: path("M20.947 24.367c0-3.916-.012-4.62-.084-4.757c-.065-.127-.95-.663-4.042-2.45c-2.177-1.257-3.959-2.318-3.96-2.358c0-.057 1.637-.071 7.996-.071c7.192 0 8.005.009 8.086.09c.05.05.09.126.09.17c0 .105-7.956 13.927-8.03 13.953c-.036.012-.056-1.616-.056-4.577");
}

.pdpg1_5cr {
  fill: var(--svg-color--a4a4a4, #a4a4a4);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.vbc8dybxy {
  fill: var(--svg-color--fff, #fff);
  d: path("m20.476 9.388l-8.217 4.755a.718.72 0 0 0-.359.622v9.59c0 .257.138.493.359.62l8.214 4.758a.855.857 0 0 0 .853 0l8.215-4.757a.718.72 0 0 0 .359-.62v-9.591a.718.72 0 0 0-.36-.622l-8.215-4.755a.863.866 0 0 0-.851 0m-7.56 5.32H28.77c.225 0 .367.247.254.442l-7.928 13.77c-.053.093-.195.056-.195-.05v-9.02a.504.506 0 0 0-.253-.438l-7.788-4.506c-.093-.054-.054-.197.053-.197");
}

.x33zjbcyw {
  fill: var(--svg-color--a4a4a4, #a4a4a4);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}
</style><path class="x33zjbcyw"/><path class="pdpg1_5cr"/><path class="vbc8dybxy"/><path class="fvrcs7l5c"/>`,
		"fallback": "vscode-icons:folder-type-cursor-opened",
	});
}

export default Component;
